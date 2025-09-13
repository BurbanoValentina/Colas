class Queue<T> {
  private elements: T[] = [];

  enqueue(element: T): void {
    this.elements.push(element);
  }

  dequeue(): T | undefined {
    return this.elements.shift();
  }

  front(): T | undefined {
    return this.elements[0];
  }

  isEmpty(): boolean {
    return this.elements.length === 0;
  }

  size(): number {
    return this.elements.length;
  }

  show(): void {
    console.log(this.elements);
  }
}

class Fan {
  constructor(public name: string, public ticketBought: boolean = false) {}
}
class Concert {
  private fanQueue: Queue<Fan> = new Queue<Fan>();
  constructor(public concertName: string) {}
  joinQueue(fan: Fan): void {
    this.fanQueue.enqueue(fan);
    console.log(`${fan.name} joined the queue for ${this.concertName}.`);
  }
  startTicketSales(): void {
    console.log(`Starting ticket sales for ${this.concertName}...`);
    while (!this.fanQueue.isEmpty()) {
      const fan = this.fanQueue.dequeue();
      if (fan) {
        fan.ticketBought = true;
        console.log(`${fan.name} bought a ticket for ${this.concertName}.`);
      }
    }
    console.log("All fans in the queue have been served.");
  }
}
const blackpinkConcert = new Concert("Blackpink World Tour");
blackpinkConcert.joinQueue(new Fan("Valentina"));
blackpinkConcert.joinQueue(new Fan("Duvan"));
blackpinkConcert.joinQueue(new Fan("Julia"));
blackpinkConcert.joinQueue(new Fan("David"));
blackpinkConcert.startTicketSales();