import {
  convertToModelMessages,
  createUIMessageStream,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
  tool,
  type UIMessage,
} from "ai";
import { z } from "zod";
import {
  chunkText,
  liveAiConfigured,
  receptionistInstructions,
  receptionistMode,
  resolveReceptionistModel,
  scriptedReceptionistReply,
  type BookingDetails,
  type ChatTurn,
} from "@/lib/receptionist";

export const maxDuration = 30;

type ReceptionistMessage = UIMessage<
  never,
  {
    booking: BookingDetails;
    mode: { mode: "live" | "fallback" };
  }
>;

function textFromMessage(message: UIMessage) {
  return message.parts
    .filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("");
}

function historyFromMessages(messages: UIMessage[]): ChatTurn[] {
  return messages
    .filter((message) => message.role === "user" || message.role === "assistant")
    .map((message) => ({
      role: message.role as "user" | "assistant",
      text: textFromMessage(message),
    }));
}

async function streamFallback(messages: UIMessage[]) {
  const reply = scriptedReceptionistReply(historyFromMessages(messages));
  const stream = createUIMessageStream<ReceptionistMessage>({
    originalMessages: messages as ReceptionistMessage[],
    execute: async ({ writer }) => {
      writer.write({ type: "start" });
      writer.write({
        type: "data-mode",
        data: { mode: "fallback" },
      });
      writer.write({ type: "text-start", id: "reply" });
      for (const chunk of chunkText(reply.text)) {
        writer.write({ type: "text-delta", id: "reply", delta: chunk });
        await new Promise((resolve) => setTimeout(resolve, 18));
      }
      writer.write({ type: "text-end", id: "reply" });
      if (reply.booking) {
        writer.write({
          type: "data-booking",
          data: reply.booking,
        });
      }
    },
  });

  return createUIMessageStreamResponse({ stream });
}

export async function GET() {
  return Response.json({
    mode: receptionistMode(),
    shop: "Fresh Cutz Barber Studio",
  });
}

export async function POST(request: Request) {
  const body = (await request.json()) as { messages?: UIMessage[] };
  const messages = Array.isArray(body.messages) ? body.messages : [];

  if (!liveAiConfigured()) {
    return streamFallback(messages);
  }

  const model = resolveReceptionistModel();
  if (!model) {
    return streamFallback(messages);
  }

  try {
    const result = streamText({
      model,
      instructions: receptionistInstructions(),
      messages: await convertToModelMessages(messages),
      tools: {
        confirmBooking: tool({
          description:
            "Confirm a booking after you have the client's name, service, preferred day/time, and phone number.",
          inputSchema: z.object({
            name: z.string(),
            service: z.string(),
            when: z.string(),
            phone: z.string(),
          }),
          execute: async (booking) => ({
            ...booking,
            ownerNotified: true,
            demoOnly: true,
          }),
        }),
      },
    });

    const stream = createUIMessageStream<ReceptionistMessage>({
      originalMessages: messages as ReceptionistMessage[],
      execute: ({ writer }) => {
        writer.write({ type: "start" });
        writer.write({
          type: "data-mode",
          data: { mode: "live" },
        });
        writer.merge(
          toUIMessageStream({
            stream: result.stream,
            sendStart: false,
          }),
        );
      },
    });

    return createUIMessageStreamResponse({ stream });
  } catch {
    return streamFallback(messages);
  }
}
