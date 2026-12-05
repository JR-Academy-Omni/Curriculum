export interface Identity { facility_id:string; role:string }
export interface Config { mode:'offline'|'live'; top_k:number; chunk_chars:number; overlap:number; min_score:number; embedding_model:string; generation_model:string }
export interface Chunk { document_id:string; version:string; status:string; facility_id:string; allowed_roles:string[]; title:string; section:string; text:string; chunk_id:string; content_hash:string }
export interface Hit extends Chunk { score:number }
export interface Claim { text:string; source_ids:string[] }
export interface Answer { status:'answered'|'no_answer'|'invalid_output'; claims:Claim[]; missing_information:string }
// Required src/rag.ts exports: defaults:Config; cosine; allowed; validateOutput;
// chunkDocuments; Pipeline(config?:Config), with chunks/retrieve/candidate; evaluate.
// Tests define exact behavior. Missing src/rag.ts is the intentional starting point.
