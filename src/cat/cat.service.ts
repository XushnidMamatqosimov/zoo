import { Injectable } from '@nestjs/common';

@Injectable()
export class CatService {
    public getHello(): string{
        return "Moyov-myov"
    }

     public introduce(): string{
        return "My Name is Tom"
    }
}

