import { supabase } from "./supabase";
import type { Booking } from "@/types/tutoring";

export async function getBookings() {
    const { data, error } = await supabase.from('bookings').select('*');
    if (error) throw error;
    return data as Booking[];

}

export async function addBooking(booking : { session_id: number; student_id: string; topic: string;}) {
    const { error } = await supabase.from('bookings').insert(booking);
    if (error) throw error;
}

export async function deleteBooking(id : number) {
    const { error } = await supabase.from('bookings').delete().eq('id', id);
    if (error) throw error;

}

export async function checkIn(id: number) {
    const { error } = await supabase.from('bookings').update({checked_in: true}).eq('id', id);
    if (error) throw error;
}