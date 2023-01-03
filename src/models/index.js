// @ts-check
import { initSchema } from '@aws-amplify/datastore';
import { schema } from './schema';



const { Kid, Location, Parent } = initSchema(schema);

export {
  Kid,
  Location,
  Parent
};