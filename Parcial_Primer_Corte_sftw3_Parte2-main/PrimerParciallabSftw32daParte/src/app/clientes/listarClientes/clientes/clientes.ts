import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ClienteService } from '../../servicios/cliente-service';
import { HttpClientModule } from '@angular/common/http';
import Swal from 'sweetalert2';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { Cliente } from '../../modelos/cliente';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [CommonModule, RouterLink, HttpClientModule, SweetAlert2Module],
  templateUrl: './clientes.html',
  styleUrl: './clientes.css'
})
export class Clientes {

  public clientes: Cliente[] = [];

  constructor(private objclienteService: ClienteService) { }

  ngOnInit(): void {
    this.objclienteService.getClientes().subscribe
      (
        clientes => {
          console.log("listando clientes");
          this.clientes = clientes;
        },
        
      );
  }
}