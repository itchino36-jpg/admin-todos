import { Todo } from "@/generated/prisma/client";

export const updateTodo = async (id:string , complete: boolean): Promise<Todo> => {

    const body = {complete};

    const todo = await fetch (`/api/todo/[id]/${id}`,{
        method: 'PUT',
        body: JSON.stringify(body),
        headers:{
            'Content-Type' : 'application/json'
        }
    }).then( res => res.json());

    console.log({todo});

    return todo;

}