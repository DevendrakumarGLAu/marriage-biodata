import { Component, ElementRef, ViewChild } from "@angular/core";

@Component({
    selector: "app-moble-outer-footer",
    templateUrl: "./moble-outer-footer.component.html",
    styleUrls: ["./moble-outer-footer.component.scss"]
})

export class MobleOuterFooterComponent {
     @ViewChild('fabIcon') fabIcon!: ElementRef;

  rotateIcon(event: any) {
    this.fabIcon.nativeElement.style.transform = 'rotate(90deg)';
  }

  resetIcon(event: any) {
    this.fabIcon.nativeElement.style.transform = 'rotate(0deg)';
  }

  // Button scale effects
  scaleDown(event: any) {
    event.currentTarget.style.transform = 'scale(0.9)';
  }

  scaleUp(event: any) {
    event.currentTarget.style.transform = 'scale(1)';
  }

  hoverColor(event: any, color: string) {
    event.currentTarget.style.color = color;
  }
}