import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { TaskService } from './task.service';

@Controller('task')
export class TaskController {
    constructor(private readonly taskService: TaskService) {}

    @Get()
    findAll() {
        return this.taskService.findAll()
    }

    @Get('/:id')
    findOne(@Param('id') id: string) {
        return this.taskService.findOne(id)
    }

    @Post()
    createTask(@Body() data: any) {
        return this.taskService.createTask(data)
    }

    @Put('/:id')
    updateTask(@Param('id') id: string, @Body() data:any) {
        return this.taskService.updateTask(id, data)
    }
}