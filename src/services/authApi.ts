import { supabase } from "./supabase";

export async function signIn(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({email,password});
    if (error) throw error;

}


export async function signUp(email: string, password: string) {
   const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) throw error;
    if (!data.session) throw new Error('No session: email confirmation is on');
}


export async function signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;

}