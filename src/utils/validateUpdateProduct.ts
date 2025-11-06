import { check } from 'express-validator';

// Exportar un array de middleware de validación

export const validateUpdateProduct = [
    check('name')
        .notEmpty().withMessage('El nombre del Producto no puede ir vacio'),

    check('price')
        .isNumeric().withMessage('Valor de precio no válido')
        .notEmpty().withMessage('El precio no puede ir vacio')
        .custom(value => value > 0).withMessage('El precio debe ser mayor a 0'),

    check('availability')
        .isBoolean().withMessage('Valor para disponibilidad no válido')
];
