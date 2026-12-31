import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import type { InquiryInput, InquiryRecord } from "@/lib/inquiry-schema";

export async function storeInquiry(
  input: InquiryInput,
): Promise<InquiryRecord> {
  const record: InquiryRecord = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    businessName: input.businessName,
    ownerName: input.ownerName,
    email: input.email,
    phone: input.phone,
    currentWebsite: input.currentWebsite,
    needs: input.needs,
    timeline: input.timeline,
  };

  const dataDir = path.join(process.cwd(), "data");
  await mkdir(dataDir, { recursive: true });
  await appendFile(
    path.join(dataDir, "inquiries.jsonl"),
    `${JSON.stringify(record)}\n`,
    "utf8",
  );

  return record;
}
