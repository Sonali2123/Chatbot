import { getVectorStore } from "./vectorStore";

export async function retrieveMemories(
    question: string
) {
    try{
        // console.log("Searching Chroma...");
    // console.log("Session:", sessionId);
    const vectorStore = await getVectorStore();
    const docs = await vectorStore.similaritySearch(question, 5); 
    // console.log("Docs found:",docs.length);
    // console.log(docs)
    await vectorStore.similaritySearch(question, 5);
    return docs.map(doc => doc.pageContent).join("\n");
    }catch(error){
        console.error("Chroma Error:");
        console.error(error);
        throw error;
    }
}