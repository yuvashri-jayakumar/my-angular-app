import { Component, computed, input, Input, signal } from '@angular/core';
import { DUMMY_USERS } from './dummy-users';
const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);
@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  get useSignal() {
    return true;
  };
  selectedUser = DUMMY_USERS[randomIndex];
  users = DUMMY_USERS;
  content = 'selected user is ' + this.selectedUser.name;
  get imgPath() {
    return '../../assets/users/' + this.selectedUser.avatar;
  }

  onSelectUser() {
    const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);
    this.selectedUser = DUMMY_USERS[randomIndex];
  }

  selectedUserSignal = signal(DUMMY_USERS[randomIndex]);
  imgPathSignal = computed(() => '../../assets/users/' + this.selectedUserSignal().avatar);
  onSelectUserSignal() {
    const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);
    this.selectedUserSignal.set(DUMMY_USERS[randomIndex]);
  }

  // @Input({required:true}) avatar !: string;
  // @Input({required:true}) name !: string;
  // get imagePath(){
  //   return '../../assets/users/'+this.avatar;
  // }

  avatar = input<string>();
  name = input.required<string>();
  get imagePath() {
    return '../../assets/users/' + this.avatar();
  }

}
