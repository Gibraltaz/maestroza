import type { MtzApiContext, MtzApiHandler, MtzApiRouteGroup } from "../../api.js";

/**
 * Cette fonction est associée à la route POST «/api/v1/auth/login».
 */
const loginPostRouteHandler: MtzApiHandler = async (_context: MtzApiContext): Promise<any> => {
  return {

  };
};

/**
 * Cette fonction est associée à la route POST «/api/v1/auth/logout».
 */
const logoutPostRouteHandler: MtzApiHandler = async (_context: MtzApiContext): Promise<any> => {
  throw new Error("Logout route not implemented");
};


const routeGroup: MtzApiRouteGroup = {
  path: 'auth',
  routes: [
    {
      path: 'login',
      method: 'POST',
      handler: loginPostRouteHandler
    },
    {
      path: 'logout',
      method: 'POST',
      handler: logoutPostRouteHandler
    }
  ] 
};

export default routeGroup;

