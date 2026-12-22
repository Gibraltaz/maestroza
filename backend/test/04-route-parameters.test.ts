/*
 * SPDX-License-Identifier: LGPL-3.0-or-later
 * Copyright (C) 2026 Executive Gibraltaz
 */

import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { backendJsonGet, backendJsonPost, startMaestrozaBackend, stopMaestrozaBackend } from './helpers/backend.js';


describe("Route parameters", () => {

  beforeAll(async () => {
    await startMaestrozaBackend();
  }, 10000);

  afterAll(async () => {
    await stopMaestrozaBackend();
  });

  it("should be transfert via query parameters (GET request)", async () => {
    const res = await backendJsonGet(
      'api/v1/util/echo?message1=value1&message2=value2',
      { lang: 'fr'}
    );
    expect(res).not.to.equal(null);
    expect(res).to.be.instanceOf(Object);
    expect(res).to.have.property('data');
    expect(res.data).to.have.property('received');
    expect(res.data.received).to.deep.equal({
      message1:"value1",
      message2:"value2"
    });
  });

  it("should be transfert via json body (POST request)", async () => {
    const res = await backendJsonPost(
      'api/v1/util/echo',
      {
        message1:"test message 1",
        message2:"test message 2"
      }
    );
    expect(res).not.to.equal(null);
    expect(res).to.be.instanceOf(Object);
    expect(res).to.have.property('data');
    expect(res.data).to.have.property('received');
    expect(res.data.received).to.deep.equal({
      message1:"test message 1",
      message2:"test message 2"
    });
  });

  it("should be transfert via named parameters as part of URL", async () => {
    const res = await backendJsonPost(
      'api/v1/util/echo/value1/value2',
      { lang: 'fr'}, {
      }
    );
    expect(res).not.to.equal(null);
    expect(res).to.be.instanceOf(Object);
    expect(res).to.have.property('data');
    expect(res.data).to.have.property('received');
    expect(res.data.received).to.deep.equal({
      lang: 'fr',
      param1:'value1',
      param2:'value2'
    });
  });


});
