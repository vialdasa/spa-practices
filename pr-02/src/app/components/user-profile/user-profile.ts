import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export enum UserStatus {
  Active = 'Active',
  Inactive = 'Inactive',
  Pending = 'Pending',
}
export interface User {
  id: number;
  name: string;
  status: UserStatus;
  address: {
    city: string;
    street: string;
  };
  hobbies: string[];
}

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css',
})

export class UserProfileComponent {
  user: User = {
  id: 10,
  name: 'Web-дизайн — варіант 10',
  status: UserStatus.Active,
  address: {
    city: 'Sumy',
    street: 'Shevchenka 10',
  },
  hobbies: ['UI/UX', 'Figma', 'Frontend'],
};
  getHobbiesCount(): number {
  return this.user.hobbies.length;
}
}
