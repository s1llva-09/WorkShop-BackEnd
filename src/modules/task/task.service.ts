import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Task } from './task.schema';
import { Model } from 'mongoose';

//Aqui simimulamos o BD para inserir informações de teste para retorno
@Injectable() 
export class TaskService {

    constructor(
    @InjectModel(Task.name)
    private readonly taskModel: Model<Task>,
    ) {}

    public findAll() {
        return this.taskModel.find()
    }

    public findOne(id: string) {
        return this.taskModel.findById(id)
    }

    public createTask(data: any) {
        return this.taskModel.create(data)
    }

    public updateTask(id: string, data: any) {
        return this.taskModel.findByIdAndUpdate(id, data, { new: true })
    }

    public deleteTask(id: string) {
        return this.taskModel.findByIdAndDelete(id)
    }
}