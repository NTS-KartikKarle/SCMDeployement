import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'orderStatus'
})
export class OrderStatusPipe implements PipeTransform {
  transform(value: number): string {
    switch (value) {
     
      case 1:
        return 'PENDING';
      case 2:
        return 'ASSIGNED';
      case 3:
        return 'DELIVERED';
         case 4:
        return 'ALL';
      default:
        return 'ALL';
    }
  }
}
