export class Hook {
  size: number = 16;
}

export class HelloResponse {
  phrase!: string;
  id!: string;
  quantity!: number;
  hooks: Hook[] = [];
}
