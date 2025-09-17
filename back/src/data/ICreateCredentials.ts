import type { ICredential } from '../interfaces/ICredential.js';


const credentials: ICredential[] = [];
let nextId = 1;

function createCredential(username: string, password: string): number {
  const newCredential: ICredential = {
    id: nextId++,
    username,
    password,
  };
  credentials.push(newCredential);
  return newCredential.id;
}

export { createCredential, credentials };
