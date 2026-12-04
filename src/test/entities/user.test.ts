import { createUserRepository, findUserIdByUsername, isNumericId } from "@/entities/user";
import { toUser, toUsers } from "@/entities/user/model/toUser";
import { AppError } from "@/shared/lib";
import { createFakeHttp, rawUser } from "../fakes";

describe("toUser", () => {
  it("convierte un usuario válido", () => {
    expect(toUser(rawUser)).toEqual(rawUser);
  });

  it.each([null, undefined, { id: "x" }])("rechaza %j", (raw) => {
    expect(toUser(raw)).toBeNull();
  });

  it("rellena campos vacíos y convierte el teléfono numérico", () => {
    const user = toUser({
      ...rawUser,
      name: "",
      phone: 123,
      company: { name: "" },
      address: { street: "", city: "", zipcode: "" },
    });
    expect(user).toMatchObject({
      name: "Unknown",
      phone: "123",
      company: { name: "Unknown", catchPhrase: "Unknown" },
      address: { street: "Unknown", suite: "N/A", city: "Unknown", zipcode: "Unknown" },
    });
  });

  it("rellena el resto de campos de texto vacíos", () => {
    const user = toUser({ ...rawUser, username: "", email: "", phone: "", website: "" });
    expect(user).toMatchObject({ username: "Unknown", email: "Unknown", phone: "Unknown", website: "Unknown" });
  });

  it("descarta inválidos de una lista", () => {
    expect(toUsers([rawUser, null, { id: "x" }])).toHaveLength(1);
    expect(toUsers("no es lista")).toEqual([]);
  });
});

describe("búsqueda de usuarios", () => {
  const users = toUsers([rawUser]);

  it("reconoce IDs numéricos", () => {
    expect(isNumericId("12")).toBe(true);
    expect(isNumericId("12a")).toBe(false);
  });

  it("busca por username sin distinguir mayúsculas", () => {
    expect(findUserIdByUsername("  bRET ", users)).toBe(1);
    expect(findUserIdByUsername("nadie", users)).toBeNull();
  });
});

describe("userRepository", () => {
  it("devuelve null ante un 404", async () => {
    await expect(createUserRepository(createFakeHttp({}).http).getById(9)).resolves.toBeNull();
  });

  it("propaga otros errores", async () => {
    const { http } = createFakeHttp({ "users/1": new AppError("http", "HTTP 500", 500) });
    await expect(createUserRepository(http).getById(1)).rejects.toMatchObject({ code: "http" });
  });

  it("rechaza respuestas que no cumplen el contrato", async () => {
    const { http } = createFakeHttp({ "users/1": {} });
    await expect(createUserRepository(http).getById(1)).rejects.toMatchObject({ code: "invalidResponse" });
  });

  it("lista los usuarios válidos", async () => {
    const { http } = createFakeHttp({ users: [rawUser, {}] });
    await expect(createUserRepository(http).getAll()).resolves.toHaveLength(1);
  });
});
