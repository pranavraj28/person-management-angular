import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PersonService } from '../../services/person.service';
import { Person } from '../../models/person.model';

@Component({
  selector: 'app-person-list',
  templateUrl: './person-list.component.html',
  styleUrls: ['./person-list.component.css']
})
export class PersonListComponent implements OnInit {
  persons: Person[] = [];
  loading: boolean = false;

  constructor(
    private personService: PersonService,
    private router: Router
  ) { }

  ngOnInit() {
    this.loadPersons();
  }

  loadPersons() {
    this.loading = true;
    this.personService.getAllPersons().subscribe(
      (data) => {
        this.persons = data;
        this.loading = false;
      },
      (error) => {
        console.error('Error loading persons:', error);
        this.loading = false;
      }
    );
  }

  editPerson(id: string) {
    this.router.navigate(['/edit', id]);
  }

  deletePerson(id: string) {
    this.router.navigate(['/delete', id]);
  }

  addPerson() {
    this.router.navigate(['/edit']);
  }
}