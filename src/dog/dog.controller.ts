import { Body, Controller, Get, Param, Post, Query, Req, Res } from '@nestjs/common';
import { DogService } from './dog.service';
import { Request, Response } from 'express';

@Controller('dog')
export class DogController {
    constructor(private readonly DogService: DogService) { }

    @Get()
    public getHello(): string {
        return this.DogService.getHello();
    }


    @Get("greet/:id")
    public introduce(@Param() params: any, @Query() query: any): string {
        console.log("params: ", params)
        console.log("query: ", query);
        return this.DogService.introduce();

    }

     @Post("edit")
    public modifyDetail(@Body() body: any): string {
        console.log("body: ", body);
        return this.DogService.modifyDetail();
    }

}
