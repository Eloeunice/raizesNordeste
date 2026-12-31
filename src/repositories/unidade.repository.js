import { prisma } from "./prisma.js";
export function buscarUnidadePorId(id) {
  return prisma.unidade.findUnique({
    where: { id },
  });
}
