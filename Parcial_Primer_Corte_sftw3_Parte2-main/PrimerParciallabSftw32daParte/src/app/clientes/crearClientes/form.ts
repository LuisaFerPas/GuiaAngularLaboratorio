import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { Cliente } from '../modelos/cliente';
import { ClienteService } from '../servicios/cliente-service';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})


export class Form {

  constructor(private clienteService: ClienteService, private router: Router){}  

  public cliente : Cliente = new Cliente();
  public titulo:String = 'Crear Cliente';

  public crearCliente()
  {
    console.log("Creando el cliente...");
    this.clienteService.create(this.cliente).subscribe(
        response =>
        {
          console.log("Cliente creado exitosamente");
          console.log(this.cliente);
          this.router.navigate(["clientes/listarClientes"]),
          Swal.fire('Nuevo Cliente',`Cliente ${response.toString} creado correctamente!`,'success');
          
        },
        (error) => {
        console.error('Error al crear cliente:', error);
        Swal.fire('Error', 'Ocurrió un error al crear el cliente', 'error');
      }

    )


  }

}
