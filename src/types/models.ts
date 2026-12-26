export interface Utente {
  id: string;
  email: string;
  avatar_url: string;
  creato_il: string;
}

export interface Lega {
  id: string;
  nome: string;
  creato_da: string;
  creato_il: string;
}

export interface Stagione {
  id: string;
  lega_id: string;
  nome: string;
  inizio: string | null;
  fine: string | null;
  terminata: boolean;
  creato_il: string;
}

export interface Giocatore {
  id: string;
  utente_id: string | null;
  lega_id: string;
  nome: string;
  is_admin: boolean;
  creato_il: string;
}

export type TipoPartita = 5 | 7 | 11;

export interface Partita {
  id: string;
  lega_id: string;
  stagione_id: string;
  nome: string | null;
  data: string;
  tipo_partita: TipoPartita;
  terminata: boolean;
  solo_squadra_a: boolean;
  creato_il: string;
}

export type Squadra = "A" | "B";

export interface GiocatoriPartita {
  id: string;
  partita_id: string;
  giocatore_id: string;
  squadra: Squadra;
  gol: number;
  assist: number;
  creato_il: string;

  // Joins (optional)
  giocatore?: Giocatore;
}

export type Voto = -2 | -1 | 1 | 2;

export interface VotiGiocatorePartita {
  id: string;
  partita_id: string;
  giocatore_id: string;
  utente_id: string;
  voto: Voto;
}

export interface MvpGiocatorePartita {
  id: string;
  partita_id: string;
  giocatore_id: string;
  utente_id: string;
}

export interface VotiFinaliPartita {
  id: string;
  lega_id: string;
  partita_id: string;
  giocatore_id: string;
  media_voti: number;
  bonus_gol: number;
  bonus_assist: number;
  bonus_mvp: number;
  voto_finale: number;
}
