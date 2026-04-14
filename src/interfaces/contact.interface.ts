export interface Contact {
    id: string;
    name: string;
    email: string;
    phone: string;
    // address?: string;
    // birthday?: Date;
}

export interface ContactCreate {
    name: string;
    email: string;
    phone: string;
    userEmail: string; // O campo userEmail é utilizado para identificar o usuário ao qual o contato pertence. Ele é necessário para validar a existência do usuário e associar o contato corretamente.
}

export interface ContactCreateData {
    name: string;
    email: string;
    phone: string;
    userId: string;
}

export interface ContactRepository {
    // O método create é responsável por criar um novo contato. Ele recebe um objeto do tipo ContactCreateData, que contém os dados necessários para criar um contato (como nome, email, telefone e o ID do usuário ao qual o contato pertence). O método retorna uma Promise que resolve para um objeto do tipo Contact, representando o contato criado.
    create(data: ContactCreateData): Promise<Contact>;
    findByEmailOrPhone(email: string, phone: string): Promise<Contact | null>;
    findAllContacts(userId: string): Promise<Contact[]>;
    updateContact({ id, name, email, phone }: Contact): Promise<Contact>;
    delete(id: string): Promise<boolean>;
    // findById(id: string): Promise<Contact | null>;
    // update(id: string, updatedContact: Partial<Omit<Contact, 'id'>>): Promise<Contact | null>;
    
}