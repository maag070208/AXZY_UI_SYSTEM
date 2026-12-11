import {
  FaBoxes,
  FaCheck,
  FaCut,
  FaDesktop,
  FaGraduationCap,
  FaLayerGroup,
  FaMobileAlt,
  FaMoneyBillWave,
  FaShoppingBag,
  FaTerminal,
  FaUserClock,
} from "react-icons/fa";
import type { Producto } from "./productos";

/**
 * Ícono de un producto del portafolio.
 *
 * @example
 * ```tsx
 * <ProductoIcono icono="terminal" size={16} />
 * ```
 */
export default function ProductoIcono({
  icono,
  size = 18,
}: {
  /** Ícono declarado en los datos del producto. */
  icono: Producto["icono"];
  /** Tamaño en px. @default 18 */
  size?: number;
}) {
  if (icono === "terminal") return <FaTerminal size={size} />;
  if (icono === "layers") return <FaLayerGroup size={size} />;
  if (icono === "check") return <FaCheck size={size} />;
  if (icono === "mobile") return <FaMobileAlt size={size} />;
  if (icono === "scissors") return <FaCut size={size} />;
  if (icono === "clock") return <FaUserClock size={size} />;
  if (icono === "money") return <FaMoneyBillWave size={size} />;
  if (icono === "bag") return <FaShoppingBag size={size} />;
  if (icono === "school") return <FaGraduationCap size={size} />;
  if (icono === "boxes") return <FaBoxes size={size} />;
  return <FaDesktop size={size} />;
}
