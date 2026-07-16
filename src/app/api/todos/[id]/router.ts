import prisma from '@/app/lib/prisma';
import { NextResponse} from 'next/server'
import { describe } from 'node:test';

import * as yup from 'yup';


interface Segments {
        params:{
            id: string;
        }
    }


export async function GET(request: Request, {params}:Segments){

    const {id} = params;
    const todo = await prisma.todo.findFirst({where: {id}});

    if ( !todo ){
        return NextResponse.json({ message: `Todo con id ${id} no existe`},{status: 404})
    }
    

    return NextResponse.json(todo)
}


const putSchema = yup.object({
    complete: yup.boolean().optional(),
    describe: yup.string().optional(),
})   

export async function PUT(request: Request,{ params }: Segments) {
    const {id} = params;
    const todo = await prisma.todo.findFirst({ where: {id}});

    if ( !todo) {
        return NextResponse.json({ message: `Todo con id ${id} no exite`}, { status : 404})
    }

    const {complete, description, ...rest}  = await request.json();

    const updatedTodo = await prisma.todo.update({
        where: {id},
        data: { complete, description}
    })

    return NextResponse.json(updatedTodo);
    
}