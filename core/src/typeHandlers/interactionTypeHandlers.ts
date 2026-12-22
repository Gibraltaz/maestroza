import {
  ElementName, ElementPath, rootName,
  ElementData, rootTypeContainerName, typeElementName,
  TypeDeclaration, BuildElementDataCallback,
  BuildElementDataFunction, BuildElementDataHelpers,
  pathToString, pathEquals
} from '@maestroza/kernel';

import {
  componentTypePath,
  interactionTypeContainerName, interactionTypeContainerPath,
  formTypeName,
  fieldTypeContainerName, fieldTypeContainerPath,
  textFieldTypeName, passwordFieldTypeName,
  formTypePath
} from "../global.js";

const buildInteractionsElementDataFunction: BuildElementDataFunction = async (
  _elementName: ElementName,
  _parentPath: ElementPath,
  _params:Record<string, any>,
  _helpers: BuildElementDataHelpers
): Promise<ElementData> => {
  throw new Error(`Cannot instanciate component type «${pathToString(interactionTypeContainerPath)}»`);
};

const buildFieldsElementDataFunction: BuildElementDataFunction = async (
  _elementName: ElementName,
  _parentPath: ElementPath,
  _params:Record<string, any>,
  _helpers: BuildElementDataHelpers
): Promise<ElementData> => {
  throw new Error(`Cannot instanciate component type «${pathToString(fieldTypeContainerPath)}»`);
};


const buildFormDataFunction: BuildElementDataFunction = async (
  _elementName: ElementName,
  _parentPath: ElementPath,
  _params:Record<string, any>,
  _helpers: BuildElementDataHelpers
): Promise<ElementData> => {
  return {
  } as ElementData;
};

const buildFieldDataFunction: BuildElementDataFunction = async (
  _elementName: ElementName,
  parentPath: ElementPath,
  _params:Record<string, any>,
  helpers: BuildElementDataHelpers
): Promise<ElementData> => {
  const parentElement = await helpers.getElement(parentPath);
  if (parentElement === null)
    throw new Error("Can not find parent");
  if (! pathEquals(parentElement.elementType, formTypePath))
    throw new Error("toto");
  return {} as ElementData;
};


const interactionTypeContainerDeclaration: TypeDeclaration = {
  elementName: interactionTypeContainerName,
  parentPath: componentTypePath  as ElementPath,
  elementType: [rootName, rootTypeContainerName, typeElementName] as ElementPath,
  isDerivable: true,
  isContainer: true,
  isVolatile: false,
  callbacks: [
    { name: BuildElementDataCallback, function: buildInteractionsElementDataFunction}
  ]
};

const formTypeDeclaration: TypeDeclaration = {
  elementName: formTypeName,
  parentPath: interactionTypeContainerPath  as ElementPath,
  elementType: [rootName, rootTypeContainerName, typeElementName] as ElementPath,
  isDerivable: false,
  isContainer: true,
  isVolatile: false, // FIXME un formulaire doit-il être volatile ?
  callbacks: [
    { name: BuildElementDataCallback, function: buildFormDataFunction }
  ]
};


const fieldTypeContainerDeclaration: TypeDeclaration = {
  elementName: fieldTypeContainerName,
  parentPath: interactionTypeContainerPath  as ElementPath,
  elementType: [rootName, rootTypeContainerName, typeElementName] as ElementPath,
  isDerivable: true,
  isContainer: true,
  isVolatile: false,
  callbacks: [
    { name: BuildElementDataCallback, function: buildFieldsElementDataFunction }
  ]
};


const textFieldTypeDeclaration: TypeDeclaration = {
  elementName: textFieldTypeName,
  parentPath: fieldTypeContainerPath  as ElementPath,
  elementType: [rootName, rootTypeContainerName, typeElementName] as ElementPath,
  isDerivable: false,
  isContainer: false,
  isVolatile: false,
  callbacks: [
    { name: BuildElementDataCallback, function: buildFieldDataFunction }
  ]
};

const passwordFieldTypeDeclaration: TypeDeclaration = {
  elementName: passwordFieldTypeName,
  parentPath: fieldTypeContainerPath  as ElementPath,
  elementType: [rootName, rootTypeContainerName, typeElementName] as ElementPath,
  isDerivable: false,
  isContainer: false,
  isVolatile: false,
  callbacks: [
    { name: BuildElementDataCallback, function: buildFieldDataFunction }
  ]
};

export {
  interactionTypeContainerDeclaration,
  formTypeDeclaration,
  fieldTypeContainerDeclaration,
  textFieldTypeDeclaration,
  passwordFieldTypeDeclaration
};
