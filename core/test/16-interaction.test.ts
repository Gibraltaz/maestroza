/*
 * SPDX-License-Identifier: LGPL-3.0-or-later
 * Copyright (C) 2026 Executive Gibraltaz
 */

import { describe, it, expect } from "vitest";
import { MtzEngine, ElementName, ElementPath } from "../src/Engine";
import { MemoryStore, MtzElement } from "@maestroza/kernel";

describe("Interactions", () => {
  const engine = new MtzEngine();
  let form: MtzElement;

  beforeAll( async () => {
    await engine.initialize(new MemoryStore());
  });

  it("should not create an element of type «interactions»", async () => {
    await expect(
      engine.createElement(
        'xxx-1' as ElementName,
        [ '#', 'runtime' ] as ElementPath,
        [ '#', 'types', 'component', 'interactions' ] as ElementPath,
        {}
      )
    ).rejects.toThrow("Cannot instanciate component type «/#/types/component/interactions»");
  });

  it("should not create an element of type «fields»", async () => {
    await expect(
      engine.createElement(
        'xxx-1' as ElementName,
        [ '#', 'runtime' ] as ElementPath,
        [ '#', 'types', 'component', 'interactions', 'fields' ] as ElementPath,
        {}
      )
    ).rejects.toThrow("Cannot instanciate component type «/#/types/component/interactions/fields»");
  });


  it("should create form", async () => {
    form = await engine.createElement(
      'form-1' as ElementName,
      [ '#', 'runtime' ] as ElementPath,
      [ '#', 'types', 'component', 'interactions', 'form' ] as ElementPath,
      {}
    );
    expect(form).to.be.instanceof(Object);
    expect(form).to.have.property('elementName', 'form-1');
  });

  it("should create a text field in form", async () => {
    const field = await engine.createElement(
      'field-1' as ElementName,
      [ '#', 'runtime', 'form-1' ] as ElementPath,
      [ '#', 'types', 'component', 'interactions', 'fields', 'text-field' ] as ElementPath,
      {}
    );
    expect(field).to.be.instanceof(Object);
    expect(field).to.have.property('elementName', 'field-1');
  });

  it("should create a field component only in a form ", async () => {
    await expect(
      engine.createElement(
        'xxx-3' as ElementName,
        [ '#', 'runtime' ] as ElementPath,
        [ '#', 'types', 'component', 'interactions', 'field', 'text-field' ] as ElementPath,
        {}
      )
    ).rejects.toThrow("x");
  });



  // TODO tester que seuls des fields puissent être ajoutés à un form

});

