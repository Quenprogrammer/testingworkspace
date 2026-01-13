import { Component } from '@angular/core';
import {RouterLink} from '@angular/router';
import {schoolName} from '../data';

@Component({
  selector: 'app-database',
  imports: [
    RouterLink
  ],
  templateUrl: './database.component.html',
  styleUrl: './database.component.scss'
})
export class DatabaseComponent {
AddDataMenu=[
  {name:'Blog',icon:'jawahir/admin/post.svg', link:'', description:'Home'},
  {name:'Staffs',icon:'jawahir/admin/staffs.svg', link:'', description:'Home'},
  {name:'Address',icon:'jawahir/admin/address.svg', link:'', description:'Home'},
  {name:'Post',icon:'jawahir/admin/post.svg', link:'', description:'Home'},
  {name:'Courses',icon:'home', link:'', description:'Home'},
  {name:'Events',icon:'jawahir/admin/event.svg', link:'', description:'Home'},
]
viewDataMenu=[
  {name:'Blog',icon:'jawahir/admin/blogData.svg', link:'', description:'Home'},
  {name:'Staffs',icon:'jawahir/admin/staffData.svg', link:'', description:'Home'},
  {name:'Address',icon:'jawahir/admin/addressData.svg', link:'', description:'Home'},
  {name:'Post',icon:'jawahir/admin/postData.svg', link:'', description:'Home'},
  {name:'Courses',icon:'jawahir/admin/coursesData.svg', link:'', description:'Home'},
  {name:'Events',icon:'jawahir/admin/eventData.svg', link:'', description:'Home'},
  {name:'Messages',icon:'jawahir/admin/messagesData.svg', link:'', description:'Home'},
]

  exportData = [
    { name: 'Student', icon: 'jawahir/adminIcon/data-center-data-warehouse-svgrepo-com.svg',   },
    { name: 'Lecturers', icon: 'jawahir/adminIcon/data-cluster-outline-badged-svgrepo-com.svg',  },
    { name: 'Departments', icon: 'jawahir/adminIcon/data-database-eternet-server-storage-svgrepo-com.svg',   },
    { name: 'Messages', icon: 'jawahir/adminIcon/data-definition-details-svgrepo-com.svg',   },
    { name: 'Logs', icon: 'jawahir/adminIcon/data-drive-flash-plug-usb-svgrepo-com.svg',   },
  ];
  protected readonly schoolName = schoolName;
}
