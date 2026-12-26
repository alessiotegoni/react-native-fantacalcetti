import { supabase } from "@/services/supabase/client";
import { Lega } from "@/types/models";

export class LegaService {
  private static instance: LegaService;

  private constructor() {}

  static getInstance(): LegaService {
    if (!LegaService.instance) {
      LegaService.instance = new LegaService();
    }
    return LegaService.instance;
  }

  async getAll(): Promise<Lega[]> {
    const { data, error } = await supabase
      .from("leghe")
      .select("*")
      .order("creato_il", { ascending: false });

    if (error) throw error;
    return data || [];
  }

  async getForUser(userId: string): Promise<Lega[]> {
    // Leghe dove l'utente è un giocatore
    const { data, error } = await supabase
      .from("leghe")
      .select("*, giocatori!inner(utente_id)")
      .eq("giocatori.utente_id", userId)
      .order("creato_il", { ascending: false });

    if (error) throw error;
    // The result data will have 'giocatori' property which we might want to strip or keep.
    // The type Lega doesn't have it defined in models.ts but Supabase returns it.
    // We can cast or just return it.
    return (data as any) || [];
  }

  async getById(id: string): Promise<Lega | null> {
    const { data, error } = await supabase
      .from("leghe")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;
    return data;
  }

  async create(nome: string, creatoDa: string): Promise<Lega> {
    const { data, error } = await supabase
      .from("leghe")
      .insert([{ nome, creato_da: creatoDa }])
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async update(id: string, updates: Partial<Lega>): Promise<Lega> {
    const { data, error } = await supabase
      .from("leghe")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async delete(id: string): Promise<void> {
    const { error } = await supabase.from("leghe").delete().eq("id", id);

    if (error) throw error;
  }
}

export const legaService = LegaService.getInstance();
