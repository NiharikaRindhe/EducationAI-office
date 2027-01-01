import {PR_SIMS} from "./ch07Configs.js";
export const PR_BOOK_ROUTE="/class9/maths/book/ch07";
export const PR_BOOK_REFERENCES=PR_SIMS.map(({id,reference})=>({id,printedReference:reference}));
