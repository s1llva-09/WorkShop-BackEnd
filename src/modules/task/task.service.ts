import { Injectable } from '@nestjs/common';

//Aqui simimulamos o BD para inserir informações de teste para retorno
@Injectable() 
export class TaskService {
    public findAll() {
        return 'Retornando todas as tasks'
    }

    public findOne(id: string) {
        return 'Retornando task'
    }

    public createTask(data: any) {
        return 'Criando task'
    }

    public updateTask(id: string, data: any) {
        return 'Atualizando'
    }
}
