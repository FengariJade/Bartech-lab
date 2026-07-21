export interface ChatSoporteMensaje {
  id: string;
  rol: 'user' | 'agente';
  texto: string;
  hora: string;
}