type CRUD<C = void, U = void, D = void> =
  | { type: "create"; data: C }
  | { type: "update"; data: U }
  | { type: "delete"; data: D };

type ActionsCRUD = "create" | "update" | "delete";
