import { Component } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

// Importa módulos Ionic para standalone
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-sobre',
  standalone: true,
  templateUrl: './sobre.page.html',
  styleUrls: ['./sobre.page.scss'],
  imports: [
    CommonModule,
    NgIf,
    FormsModule,
    HttpClientModule,
    IonicModule, // ✅ Importa todos os componentes Ionic (ion-header, ion-button, etc.)
  ],
})
export class SobrePage {
  cep: string = '';
  endereco: any = null;
  erro: string = '';

  constructor(private http: HttpClient) {}

  buscarCEP() {
    this.erro = '';
    this.endereco = null;

    const cepLimpo = this.cep.replace(/\D/g, '');

    if (cepLimpo.length !== 8) {
      this.erro = 'Por favor, insira um CEP válido com 8 dígitos.';
      return;
    }

    this.http.get(`https://viacep.com.br/ws/${cepLimpo}/json/`).subscribe({
      next: (res: any) => {
        if (res.erro) {
          this.erro = 'CEP não encontrado. Verifique e tente novamente.';
        } else {
          this.endereco = res;
        }
      },
      error: () => {
        this.erro = 'Erro ao buscar o CEP. Tente novamente mais tarde.';
      },
    });
  }
}

