import dotenv from "dotenv";
dotenv.config();

import fs from "fs";
import path from "path";

import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

import {
  getVectorStore,
  initVectorStore,
} from "../services/vectorStore";

async function ingestPdf(filePath: string) {
  try {
    const loader = new PDFLoader(filePath);

    const docs = await loader.load();

    console.log("PDF loaded");
    console.log("Docs:", docs.length);

    const splitter =
      new RecursiveCharacterTextSplitter({
        chunkSize: 1000,
        chunkOverlap: 200,
      });

    const chunks =
      await splitter.splitDocuments(docs);

    console.log("Chunks:", chunks.length);

    // Clean metadata for Chroma
    chunks.forEach((chunk) => {
      chunk.metadata = {
        source: path.basename(filePath),
        page:
          chunk.metadata?.loc?.pageNumber || 0,
        lineFrom:
          chunk.metadata?.loc?.lines?.from || 0,
        lineTo:
          chunk.metadata?.loc?.lines?.to || 0,
      };
    });

    console.log(
      "Final Metadata:",
      JSON.stringify(
        chunks[0].metadata,
        null,
        2
      )
    );

    const vectorStore =
      getVectorStore();

    console.log(
      "About to add documents to Chroma"
    );

    await vectorStore.addDocuments(
      chunks
    );

    console.log(
      "Documents added successfully"
    );

    console.log(
      `${path.basename(filePath)}
      -> ${chunks.length} chunks stored`
    );
  } catch (error) {
    console.error(
      "PDF Ingestion Error:"
    );
    console.error(error);
    throw error;
  }
}

async function main() {
  await initVectorStore();

  const folder = path.join(
    __dirname,
    "../data"
  );

  const files =
    fs.readdirSync(folder);

  const pdfFiles = files.filter(
    (file) =>
      file.toLowerCase().endsWith(".pdf")
  );

  console.log(
    `Found ${pdfFiles.length} PDF(s)`
  );

  for (const file of pdfFiles) {
    console.log(
      `\nProcessing: ${file}`
    );

    await ingestPdf(
      path.join(folder, file)
    );
  }

  console.log(
    "\nAll PDFs ingested successfully"
  );
}

main()
  .then(() => {
    console.log(
      "Ingestion completed"
    );
  })
  .catch((error) => {
    console.error(
      "Fatal Error:"
    );
    console.error(error);
  });