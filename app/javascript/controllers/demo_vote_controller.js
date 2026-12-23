import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="demo-vote"
export default class extends Controller {
  static targets = ["photo"]

  pick(event) {
    this.photoTargets.forEach((photo) => photo.classList.remove("picked"))
    event.currentTarget.classList.add("picked")
    this.element.classList.add("voted")
  }
}
