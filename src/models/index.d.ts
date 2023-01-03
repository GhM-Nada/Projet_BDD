import { ModelInit, MutableModel, __modelMeta__, ManagedIdentifier } from "@aws-amplify/datastore";
// @ts-ignore
import { LazyLoading, LazyLoadingDisabled, AsyncCollection } from "@aws-amplify/datastore";





type EagerKid = {
  readonly [__modelMeta__]: {
    identifier: ManagedIdentifier<Kid, 'id'>;
    readOnlyFields: 'createdAt' | 'updatedAt';
  };
  readonly id: string;
  readonly name?: string | null;
  readonly email: string;
  readonly Nphone?: string | null;
  readonly gender?: boolean | null;
  readonly address?: (string | null)[] | null;
  readonly parentID: string;
  readonly Locations?: (Location | null)[] | null;
  readonly categorie?: boolean | null;
  readonly createdAt?: string | null;
  readonly updatedAt?: string | null;
}

type LazyKid = {
  readonly [__modelMeta__]: {
    identifier: ManagedIdentifier<Kid, 'id'>;
    readOnlyFields: 'createdAt' | 'updatedAt';
  };
  readonly id: string;
  readonly name?: string | null;
  readonly email: string;
  readonly Nphone?: string | null;
  readonly gender?: boolean | null;
  readonly address?: (string | null)[] | null;
  readonly parentID: string;
  readonly Locations: AsyncCollection<Location>;
  readonly categorie?: boolean | null;
  readonly createdAt?: string | null;
  readonly updatedAt?: string | null;
}

export declare type Kid = LazyLoading extends LazyLoadingDisabled ? EagerKid : LazyKid

export declare const Kid: (new (init: ModelInit<Kid>) => Kid) & {
  copyOf(source: Kid, mutator: (draft: MutableModel<Kid>) => MutableModel<Kid> | void): Kid;
}

type EagerLocation = {
  readonly [__modelMeta__]: {
    identifier: ManagedIdentifier<Location, 'id'>;
    readOnlyFields: 'createdAt' | 'updatedAt';
  };
  readonly id: string;
  readonly Datetime: string;
  readonly position?: string | null;
  readonly kidID: string;
  readonly createdAt?: string | null;
  readonly updatedAt?: string | null;
}

type LazyLocation = {
  readonly [__modelMeta__]: {
    identifier: ManagedIdentifier<Location, 'id'>;
    readOnlyFields: 'createdAt' | 'updatedAt';
  };
  readonly id: string;
  readonly Datetime: string;
  readonly position?: string | null;
  readonly kidID: string;
  readonly createdAt?: string | null;
  readonly updatedAt?: string | null;
}

export declare type Location = LazyLoading extends LazyLoadingDisabled ? EagerLocation : LazyLocation

export declare const Location: (new (init: ModelInit<Location>) => Location) & {
  copyOf(source: Location, mutator: (draft: MutableModel<Location>) => MutableModel<Location> | void): Location;
}

type EagerParent = {
  readonly [__modelMeta__]: {
    identifier: ManagedIdentifier<Parent, 'id'>;
    readOnlyFields: 'createdAt' | 'updatedAt';
  };
  readonly id: string;
  readonly name?: string | null;
  readonly email: string;
  readonly Nphone?: string | null;
  readonly gender?: boolean | null;
  readonly address?: (string | null)[] | null;
  readonly Kids?: (Kid | null)[] | null;
  readonly categorie?: boolean | null;
  readonly createdAt?: string | null;
  readonly updatedAt?: string | null;
}

type LazyParent = {
  readonly [__modelMeta__]: {
    identifier: ManagedIdentifier<Parent, 'id'>;
    readOnlyFields: 'createdAt' | 'updatedAt';
  };
  readonly id: string;
  readonly name?: string | null;
  readonly email: string;
  readonly Nphone?: string | null;
  readonly gender?: boolean | null;
  readonly address?: (string | null)[] | null;
  readonly Kids: AsyncCollection<Kid>;
  readonly categorie?: boolean | null;
  readonly createdAt?: string | null;
  readonly updatedAt?: string | null;
}

export declare type Parent = LazyLoading extends LazyLoadingDisabled ? EagerParent : LazyParent

export declare const Parent: (new (init: ModelInit<Parent>) => Parent) & {
  copyOf(source: Parent, mutator: (draft: MutableModel<Parent>) => MutableModel<Parent> | void): Parent;
}