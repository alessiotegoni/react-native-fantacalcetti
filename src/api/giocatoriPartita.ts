import { supabase } from "@/services/supabase/client";
import { GiocatoriPartita } from "@/types/models";

export class GiocatoriPartitaService {
  private static instance: GiocatoriPartitaService;

  private constructor() {}

  static getInstance(): GiocatoriPartitaService {
    if (!GiocatoriPartitaService.instance) {
      GiocatoriPartitaService.instance = new GiocatoriPartitaService();
    }
    return GiocatoriPartitaService.instance;
  }

  async getByPartitaId(partitaId: string): Promise<GiocatoriPartita[]> {
    const { data, error } = await supabase
      .from("giocatori_partita")
      .select("*, giocatore:giocatori(*)")
      .eq("partita_id", partitaId);

    if (error) throw error;
    return (data as any) || [];
  }

  // Used for adding a player to a match
  async add(
    item: Omit<GiocatoriPartita, "id" | "creato_il">
  ): Promise<GiocatoriPartita> {
    const { data, error } = await supabase
      .from("giocatori_partita")
      .insert([item])
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async update(
    id: string,
    updates: Partial<GiocatoriPartita>
  ): Promise<GiocatoriPartita> {
    const { data, error } = await supabase
      .from("giocatori_partita")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async remove(id: string): Promise<void> {
    const { error } = await supabase
      .from("giocatori_partita")
      .delete()
      .eq("id", id);

    if (error) throw error;
  }
}

export const giocatoriPartitaService = GiocatoriPartitaService.getInstance();
