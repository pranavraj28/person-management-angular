import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PersonService } from '../../services/person.service';
import { Person } from '../../models/person.model';

@Component({
  selector: 'app-person-delete',
  templateUrl: './person-delete.component.html',
  styleUrls: ['./person-delete.component.css']
})
export class PersonDeleteComponent implements OnInit {
  person: Person | null = null;
  loading: boolean = false;
  deleting: boolean = false;

  constructor(
    private personService: PersonService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadPerson(id);
    }
  }

  loadPerson(id: string) {
    this.loading = true;
    this.personService.getPersonById(id).subscribe(
      (person) => {
        this.person = person;
        this.loading = false;
      },
      (error) => {
        console.error('Error loading person:', error);
        this.loading = false;
      }
    );
  }

  confirmDelete() {
    if (this.person && this.person._id) {
      this.deleting = true;
      this.personService.deletePerson(this.person._id).subscribe(
        () => {
          this.deleting = false;
          this.router.navigate(['/']);
        },
        (error) => {
          console.error('Error deleting person:', error);
          this.deleting = false;
        }
      );
    }
  }

  cancel() {
    this.router.navigate(['/']);
  }
}