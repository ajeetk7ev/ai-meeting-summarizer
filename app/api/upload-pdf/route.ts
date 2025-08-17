import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import os from "os";
import { v4 as uuidv4 } from "uuid";
import PDFParser from "pdf2json";


export async function POST(req: NextRequest) {
  try {

    const formData = await req.formData();
    const uploadedFile = formData.get("file") as File;

    if (!uploadedFile || !(uploadedFile instanceof File)) {
      return NextResponse.json({ error: "No valid file uploaded." }, { status: 400 });
    }

    // ✅ Save to tmp folder
    const fileName = `${uuidv4()}.pdf`;
    const tempPath = path.join(os.tmpdir(), fileName);

    const buffer = Buffer.from(await uploadedFile.arrayBuffer());
    await fs.writeFile(tempPath, buffer);

    // ✅ Extract text from PDF
    const extractedText = await parsePdfText(tempPath);

    // ✅ Clean up temp file
    await fs.unlink(tempPath);

    return NextResponse.json({ text: extractedText });
  } catch (error) {
    console.error("[PDF_UPLOAD_ERROR]", error);
    return NextResponse.json({ error: "Failed to process PDF." }, { status: 500 });
  }
}

// 🔧 Helper: parse PDF into raw text
function parsePdfText(filePath: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const pdfParser = new (PDFParser as any)(null, 1);

    pdfParser.on("pdfParser_dataError", (errData: any) => {
      console.error("[PDF_PARSE_ERROR]", errData.parserError);
      reject(errData.parserError);
    });

    pdfParser.on("pdfParser_dataReady", () => {
      const text = (pdfParser as any).getRawTextContent();
      resolve(text);
    });

    pdfParser.loadPDF(filePath);
  });
}
