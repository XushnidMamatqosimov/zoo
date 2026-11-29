import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
    public modifyDetail(): string {
        return "Modfied successfully"
    }
    
    public getHello(): string {
        return "Wow-wow"
    }

    public introduce(): string {
        return "My Name is Rex"
    }

}
