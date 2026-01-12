import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common'; // 🔥 MUST

@Component({
  selector: 'app-result',
  standalone: true,
  imports: [CommonModule], // 🔥 MUST
  templateUrl: './result.html',
})
export class Result implements OnInit {

  route = inject(ActivatedRoute);
  router = inject(Router);
  http = inject(HttpClient);
  cdr = inject(ChangeDetectorRef);

  data: any = null;
  loading = true;

  ngOnInit() {

    const attemptid = this.route.snapshot.queryParams['attemptid'];
    console.log('Attempt ID =', attemptid);

    this.http.get<any>(
      `http://localhost:8080/quizapi/attempt/attemptresult.jsp?attemptid=${attemptid}`
    ).subscribe({
      next: res => {
        console.log('RESULT API =>', res);

        this.data = res;
        this.loading = false;

        this.cdr.detectChanges(); // 🔥 FORCE UI UPDATE
      },
      error: () => {
        this.loading = false;
        alert('Result API failed');
      }
    });
  }
}
