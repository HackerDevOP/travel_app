import { Component } from '@angular/core';
import { brand_name } from '../../shared/directives/api_const';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {
  protected brandName: string = brand_name;
}
