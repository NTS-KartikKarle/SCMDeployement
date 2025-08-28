import { Component } from '@angular/core';
import { SignupRequest } from 'src/app/models/signup-request.model';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-handle-requests',
  templateUrl: './handle-requests.component.html',
  styleUrls: ['./handle-requests.component.css']
})
export class HandleRequestsComponent {
 requests: SignupRequest[] = [];

  constructor(private authService: AuthService) {
    this.loadRequests();
  }

  loadRequests() {
    this.requests = this.authService.getSignupRequests();
  }

  approve(id: number) {
    this.authService.approveRequest(id);
    this.loadRequests();
  }

  reject(id: number) {
    this.authService.rejectRequest(id);
    this.loadRequests();
  }
}
