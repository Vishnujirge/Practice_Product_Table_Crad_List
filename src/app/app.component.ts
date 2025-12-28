import { Component } from '@angular/core';
import { Iposts } from './shared/module/posts';
import { postData } from './shared/const/posts';
import { Istd } from './shared/module/std';
import { storeT } from './shared/module/stroreType';
// import { products } from './shared/const/products';
import { products } from './shared/const/productss';
import { productsT } from './shared/const/testArr';
import { testT } from './shared/module/testT'; // Make sure this path is correct and testT is exported

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'product';

  ListArr = ['HTML', 'CSS', 'TS', 'JS', 'Angular'];
  data = ['hacker', 'Ai', 'Networking', 'thread', 'tech'];
  mc = ['hacker', 'Ai', 'Networking', 'thread', 'tech'];
  table = [{ fullN: 'john doe', email: 'jd@gmail.com', contact: 123 }];

  postArr: Array<Iposts> = postData;

  stdArr: Array<Istd> = [
    {
      fname: 'John',
      lname: 'Doe',
      email: 'john.doe@gmail.com',
      contact: 9000000001,
      stdId: '101',
    },
  ];

  product: Array<storeT> = products;

  products2: Array<testT> = productsT;
}
