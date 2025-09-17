import type { ICredential } from '../interfaces/ICredential.js';

// Ejemplo de credenciales predeterminadas
const credentials: ICredential[] = [
  {
    id: 101,
    username: 'leticia.gonzalez',
    password: 'Leti1234',
  },
  {
    id: 102,
    username: 'jacinto.perez',
    password: 'Perez5678',
  },
  {
    id: 103,
    username: 'sofia.fernandez',
    password: 'Sofia2048',
  },
  {
    id: 104,
    username: 'carlos.frias',
    password: 'Carlos7182',
  },
  {
    id: 105,
    username: 'laura.schonfeld',
    password: 'Laura3957',
  },
  {
    id: 106,
    username: 'roberto.schmidt',
    password: 'Roberto8264',
  },
];


const credentialService = {
getAll: (): ICredential[] => credentials,

getById: (id: number): ICredential | undefined => credentials.find(c => c.id === id),

getByUsername: (username: string): ICredential | undefined => credentials.find(c => c.username === username),

validate: (username: string, password: string): boolean => {
    const cred = credentials.find(c => c.username === username && c.password === password);
    return !!cred;
},
validateAndGetId: (username: string, password: string): number | undefined => {
    const cred = credentials.find(c => c.username === username && c.password === password);
    return cred ? cred.id : undefined;
  },
};

export { credentialService };
