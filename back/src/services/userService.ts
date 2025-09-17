import type { IUser } from '../interfaces/IUser.js';
import { createCredential } from '../data/ICreateCredentials.js';


const users: IUser[] = [
  {
    id: 1,
    name: 'Leticia Gonzalez',
    email: 'leticia.gonzalez23@gmail.com',
    birthdate: '18/06/1983',
    nroDni: '28.456.173',
    credentials_Id: 101,
    telefono: '342-6256485',
    obraSocial: 'Jerarquicos',
    especialidad: 'Cardiologo',
  },
  {
    id: 2,
    name: 'Jacinto Pérez',
    email: 'jperez@outlook.com',
    birthdate: '05/02/1980',
    nroDni: '26.904.812',
    credentials_Id: 102,
    telefono: '341-5551234',
    obraSocial: 'Osde',
    especialidad: 'Traumatologo',
  },
  {
    id: 3,
    name: 'Sofía Fernández',
    email: '',
    birthdate: '11/11/2000',
    nroDni: '42.971.204',
    credentials_Id: 103,
    telefono: '341-4321789',
    obraSocial: 'Swiss Medical',
    especialidad: 'Psicologo',
  },
  {
    id: 4,
    name: 'Carlos Frias',
    email: '',
    birthdate: '21/9/1971',
    nroDni: '23.118.509',
    credentials_Id: 104,
    telefono: '342-5012233',
    obraSocial: 'Iapos',
  especialidad: 'Neumonologo',
  },
  {
    id: 5,
    name: 'Laura Schonfeld',
    email: 'laura.schonfeld@remax.com',
    birthdate: '22/05/1988',
    nroDni: '31.529.877',
    credentials_Id: 105,
    telefono: '341-4873321',
    obraSocial: 'Medicus',
    especialidad: 'Kinesiologo',
    sesiones:10 ,
  },
  {
    id: 6,
    name: 'Roberto Schmidt',
    email: 'rschmidt@oncity.com',
    birthdate: '18/12/1984',
    nroDni: '28.843.415',
    credentials_Id: 106,
    telefono: '342-4452211',
    obraSocial: 'Sancor',
    especialidad: 'Nutricionista',
  },
];


const userService = {
  getAll: (): IUser[] => users,
  getById: (id: number): IUser | undefined => users.find(u => u.id === id),

  createUser: (userData: Omit<IUser, 'id' | 'credentialsId'> & { username: string, password: string }): IUser => {
    const { username, password, ...rest } = userData;
    const credentialsId = createCredential(username, password);
    const newUser: IUser = {
      ...rest,
      id: users.length ? Math.max(...users.map(u => u.id)) + 1 : 1,
      credentials_Id: credentialsId,
    };
    users.push(newUser);
    return newUser;
  },
};

export { userService };
