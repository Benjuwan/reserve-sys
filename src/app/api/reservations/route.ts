import prisma from '@/lib/prisma';
import { NextResponse } from 'next/server';
import { todoItemType } from '@/components/schedule/todoItems/ts/todoItemType';

// GET
export async function GET() {
  const reservations = await prisma.orm.public.Reservation.all();
  return NextResponse.json(reservations);
}

// POST
export async function POST(request: Request) {
  const data: todoItemType = await request.json();

  const reservation = await prisma.orm.public.Reservation.create({
    /**
     * POST 操作において id / createdAt / updatedAt は記述不要
     * prisma/schema.prisma 由来の contract により自動生成される
     */
    todoID: data.todoID,
    todoContent: data.todoContent,
    edit: data.edit,
    pw: data.pw,
    person: typeof data.person !== 'undefined' ? data.person : '',
    rooms: typeof data.rooms !== 'undefined' ? data.rooms : '',
    startTime: typeof data.startTime !== 'undefined' ? data.startTime : '',
    finishTime: typeof data.finishTime !== 'undefined' ? data.finishTime : '',
  });

  return NextResponse.json(reservation);
}
