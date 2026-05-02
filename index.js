import { createClient } from "@supabase/supabase-js";
const supabaseUrl='https://yoeikiqvnsqgxoxrdumk.supabase.co'
const supabaseKey='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlvZWlraXF2bnNxZ3hveHJkdW1rIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc2ODEzNTQsImV4cCI6MjA5MzI1NzM1NH0.0egBkrDBlJf2Ja-_erNSEmIkd4Q9evMDtkO-1G0CLiw'
const supabase=createClient(supabaseUrl,supabaseKey)
async function obtenerEstudiantes() {
    const {data,error}=await supabase
    .from('Estudiantes')
    .select('*')
    
    if(error){
        console.log('Error:',error)
    }else{
        console.log('Datos:',data)
    }
}
obtenerEstudiantes()
