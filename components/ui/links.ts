/** Links to other sites open in a new tab; phone, e-mail and section links stay in this one */
export const external = (url: string) => (url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});
