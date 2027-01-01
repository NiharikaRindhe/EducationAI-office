import {SEQ_SIMS} from "./ch08Configs.js";
export const SEQ_BOOK_ROUTE="/class9/maths/book/ch08";
export const SEQ_BOOK_REFERENCES=SEQ_SIMS.map(({id,title,ref})=>({id,title,printedReference:ref}));
