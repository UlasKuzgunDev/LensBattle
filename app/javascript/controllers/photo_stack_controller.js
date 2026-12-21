import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="photo-stack"
export default class extends Controller {
  static targets = ["photo"]

  connect() {
    this.top = 4
  }

  bringToFront(event){
    if(this.top > 100) this.reset()

    this.top += 1
    event.currentTarget.style.zIndex = this.top
  }

  reset(){
    const sorted = [...this.photoTargets].sort(
      (a, b) => Number(getComputedStyle(a).zIndex) - Number(getComputedStyle(b).zIndex)
    )
    sorted.forEach((photo, i) => (photo.style.zIndex = i + 1))
    this.top = sorted.length
  }
}
