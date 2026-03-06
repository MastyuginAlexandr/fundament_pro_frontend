import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import type { Foundation, FoundationDetail, FoundationSoil } from '../shared/api/generated';
import { FoundationSoilsService, FoundationsService, SoilsService } from '../shared/api/generated';
import { logoutSuccess } from './authSlice';
import { getErrorMessage } from './utils';

export type FoundationFilters = {
  formedAtFrom?: string;
  formedAtTo?: string;
  status?: Foundation['status'];
};

type FoundationsState = {
  cartFoundationId: number | null;
  cartItemsCount: number;
  list: Foundation[];
  listLoading: boolean;
  current: FoundationDetail | null;
  currentLoading: boolean;
  actionLoading: boolean;
  error: string | null;
  success: string | null;
  filters: FoundationFilters;
};

const todayRange = (): { from: string; to: string } => {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  const date = `${yyyy}-${mm}-${dd}`;
  return {
    from: date,
    to: date,
  };
};

const range = todayRange();

const initialState: FoundationsState = {
  cartFoundationId: null,
  cartItemsCount: 0,
  list: [],
  listLoading: false,
  current: null,
  currentLoading: false,
  actionLoading: false,
  error: null,
  success: null,
  filters: {
    formedAtFrom: range.from,
    formedAtTo: range.to,
  },
};

export const fetchCartThunk = createAsyncThunk<{ foundationId: number | null; itemsCount: number }, void, { rejectValue: string }>(
  'foundations/fetchCart',
  async () => {
    try {
      const cart = await FoundationsService.foundationsCartIconRetrieve();
      return {
        foundationId: cart.foundation_id,
        itemsCount: cart.items_count,
      };
    } catch {
      return {
        foundationId: null,
        itemsCount: 0,
      };
    }
  },
);

export const addSoilToDraftThunk = createAsyncThunk<void, number, { rejectValue: string }>(
  'foundations/addSoilToDraft',
  async (soilId, { rejectWithValue }) => {
    try {
      await SoilsService.soilsAddToFoundationCreate(soilId, {} as never);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Не удалось добавить услугу в заявку'));
    }
  },
);

export const fetchFoundationListThunk = createAsyncThunk<Foundation[], FoundationFilters | undefined, { rejectValue: string }>(
  'foundations/fetchList',
  async (filters, { rejectWithValue }) => {
    try {
      return await FoundationsService.foundationsList(
        filters?.formedAtFrom,
        filters?.formedAtTo,
        '-created_at',
        undefined,
        filters?.status,
      );
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Не удалось загрузить список заявок'));
    }
  },
);

export const fetchFoundationByIdThunk = createAsyncThunk<FoundationDetail, number, { rejectValue: string }>(
  'foundations/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      return await FoundationsService.foundationsRetrieve(id);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Не удалось загрузить заявку'));
    }
  },
);

export const updateFoundationPutThunk = createAsyncThunk<
  FoundationDetail,
  { id: number; requiredLoad?: string },
  { rejectValue: string }
>('foundations/updatePut', async (payload, { rejectWithValue }) => {
  try {
    return await FoundationsService.foundationsUpdate(payload.id, {
      required_load: payload.requiredLoad ?? null,
    });
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, 'Ошибка обновления заявки через PUT'));
  }
});

export const updateFoundationPatchThunk = createAsyncThunk<
  FoundationDetail,
  { id: number; requiredLoad?: string },
  { rejectValue: string }
>('foundations/updatePatch', async (payload, { rejectWithValue }) => {
  try {
    await FoundationsService.foundationsPartialUpdate(payload.id, {
      required_load: payload.requiredLoad ?? null,
    });
    return await FoundationsService.foundationsRetrieve(payload.id);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, 'Ошибка обновления заявки через PATCH'));
  }
});

export const deleteFoundationThunk = createAsyncThunk<number, number, { rejectValue: string }>(
  'foundations/delete',
  async (id, { rejectWithValue }) => {
    try {
      await FoundationsService.foundationsDestroy(id);
      return id;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Не удалось удалить черновик'));
    }
  },
);

export const formFoundationThunk = createAsyncThunk<FoundationDetail, number, { rejectValue: string }>(
  'foundations/form',
  async (id, { rejectWithValue }) => {
    try {
      return await FoundationsService.foundationsFormUpdate(id);
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Не удалось сформировать заявку'));
    }
  },
);

export const completeFoundationThunk = createAsyncThunk<
  FoundationDetail,
  { id: number; action: 'complete' | 'reject' },
  { rejectValue: string }
>('foundations/complete', async (payload, { rejectWithValue }) => {
  try {
    return await FoundationsService.foundationsCompleteUpdate(payload.id, { action: payload.action });
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, 'Не удалось изменить итоговый статус'));
  }
});

export const startFoundationAsyncThunk = createAsyncThunk<
  { foundation_id: number; started: boolean },
  number,
  { rejectValue: string }
>('foundations/startAsync', async (id, { rejectWithValue }) => {
  try {
    const response = await axios.post<{ foundation_id: number; started: boolean }>(
      `/api/foundations/${id}/start-async/`,
      {},
      { withCredentials: true },
    );
    return response.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, 'Не удалось запустить асинхронный расчет'));
  }
});

export const updateFoundationSoilPutThunk = createAsyncThunk<
  FoundationSoil,
  { foundationId: number; soilId: number; depth: string },
  { rejectValue: string }
>('foundations/updateSoilPut', async (payload, { rejectWithValue }) => {
  try {
    return await FoundationSoilsService.foundationSoilsUpdate(payload.foundationId, payload.soilId, {
      foundation: payload.foundationId,
      soil: payload.soilId,
      depth: payload.depth,
    } as unknown as FoundationSoil);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, 'Не удалось обновить услугу в заявке через PUT'));
  }
});

export const updateFoundationSoilPatchThunk = createAsyncThunk<
  FoundationSoil,
  { foundationId: number; soilId: number; depth: string },
  { rejectValue: string }
>('foundations/updateSoilPatch', async (payload, { rejectWithValue }) => {
  try {
    return await FoundationSoilsService.foundationSoilsUpdate(payload.foundationId, payload.soilId, {
      foundation: payload.foundationId,
      soil: payload.soilId,
      depth: payload.depth,
    } as unknown as FoundationSoil);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, 'Не удалось обновить услугу в заявке через PATCH'));
  }
});

export const updateFoundationSoilByIdPatchThunk = createAsyncThunk<
  FoundationSoil,
  { relationId: number; depth: string },
  { rejectValue: string }
>('foundations/updateSoilByIdPatch', async (payload, { rejectWithValue }) => {
  try {
    return await FoundationSoilsService.foundationSoilsPartialUpdate(payload.relationId, {
      depth: payload.depth,
    });
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, 'Не удалось обновить глубину грунта в фундаменте'));
  }
});

export const removeFoundationSoilThunk = createAsyncThunk<
  { foundationId: number; soilId: number },
  { foundationId: number; soilId: number },
  { rejectValue: string }
>('foundations/removeSoil', async (payload, { rejectWithValue }) => {
  try {
    await FoundationSoilsService.foundationSoilsDestroy(payload.foundationId, payload.soilId);
    return payload;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, 'Не удалось удалить услугу из заявки'));
  }
});

export const removeFoundationSoilByIdThunk = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>('foundations/removeSoilById', async (relationId, { rejectWithValue }) => {
  try {
    await FoundationSoilsService.foundationSoilsDestroy2(relationId);
    return relationId;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error, 'Не удалось удалить грунт из чернового фундамента'));
  }
});

const setCurrent = (state: FoundationsState, foundation: FoundationDetail): void => {
  const nextFoundation = foundation as FoundationDetail & { services?: FoundationSoil[] };
  const safeServices = Array.isArray(nextFoundation.services) ? nextFoundation.services : (state.current?.services ?? []);
  state.current = {
    ...nextFoundation,
    services: safeServices,
  } as FoundationDetail;
  state.cartFoundationId = nextFoundation.status === 'черновик' ? nextFoundation.id : null;
  state.cartItemsCount = nextFoundation.status === 'черновик' ? safeServices.length : 0;
};

const foundationsSlice = createSlice({
  name: 'foundations',
  initialState,
  reducers: {
    setFoundationFilters(state, action: { payload: FoundationFilters }) {
      state.filters = action.payload;
    },
    clearFoundationMessages(state) {
      state.error = null;
      state.success = null;
    },
    clearCurrentFoundation(state) {
      state.current = null;
      state.error = null;
      state.success = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCartThunk.fulfilled, (state, action) => {
        state.cartFoundationId = action.payload.foundationId;
        state.cartItemsCount = action.payload.itemsCount;
      })
      .addCase(fetchFoundationListThunk.pending, (state) => {
        state.listLoading = true;
        state.error = null;
      })
      .addCase(fetchFoundationListThunk.fulfilled, (state, action) => {
        state.listLoading = false;
        state.list = action.payload;
      })
      .addCase(fetchFoundationListThunk.rejected, (state, action) => {
        state.listLoading = false;
        state.error = action.payload ?? 'Ошибка загрузки заявок';
      })
      .addCase(fetchFoundationByIdThunk.pending, (state) => {
        state.currentLoading = true;
        state.error = null;
      })
      .addCase(fetchFoundationByIdThunk.fulfilled, (state, action) => {
        state.currentLoading = false;
        setCurrent(state, action.payload);
      })
      .addCase(fetchFoundationByIdThunk.rejected, (state, action) => {
        state.currentLoading = false;
        state.error = action.payload ?? 'Ошибка загрузки заявки';
      })
      .addCase(addSoilToDraftThunk.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(addSoilToDraftThunk.fulfilled, (state) => {
        state.actionLoading = false;
        state.success = 'Услуга добавлена в черновик';
      })
      .addCase(addSoilToDraftThunk.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload ?? 'Не удалось добавить услугу';
      });

    const actionPending = [
      updateFoundationPutThunk.pending,
      updateFoundationPatchThunk.pending,
      formFoundationThunk.pending,
      completeFoundationThunk.pending,
      startFoundationAsyncThunk.pending,
      deleteFoundationThunk.pending,
      updateFoundationSoilPutThunk.pending,
      updateFoundationSoilPatchThunk.pending,
      updateFoundationSoilByIdPatchThunk.pending,
      removeFoundationSoilThunk.pending,
      removeFoundationSoilByIdThunk.pending,
    ];

    const actionRejected = [
      updateFoundationPutThunk.rejected,
      updateFoundationPatchThunk.rejected,
      formFoundationThunk.rejected,
      completeFoundationThunk.rejected,
      startFoundationAsyncThunk.rejected,
      deleteFoundationThunk.rejected,
      updateFoundationSoilPutThunk.rejected,
      updateFoundationSoilPatchThunk.rejected,
      updateFoundationSoilByIdPatchThunk.rejected,
      removeFoundationSoilThunk.rejected,
      removeFoundationSoilByIdThunk.rejected,
    ];

    actionPending.forEach((matcher) => {
      builder.addCase(matcher, (state) => {
        state.actionLoading = true;
        state.error = null;
        state.success = null;
      });
    });

    builder
      .addCase(updateFoundationPutThunk.fulfilled, (state, action) => {
        state.actionLoading = false;
        setCurrent(state, action.payload);
        state.success = 'PUT: заявка обновлена';
      })
      .addCase(updateFoundationPatchThunk.fulfilled, (state, action) => {
        state.actionLoading = false;
        setCurrent(state, action.payload);
        state.success = 'PATCH: заявка обновлена';
      })
      .addCase(formFoundationThunk.fulfilled, (state, action) => {
        state.actionLoading = false;
        setCurrent(state, action.payload);
        state.success = 'Заявка сформирована';
      })
      .addCase(completeFoundationThunk.fulfilled, (state, action) => {
        state.actionLoading = false;
        setCurrent(state, action.payload);
        state.success = 'Статус заявки обновлен';
      })
      .addCase(startFoundationAsyncThunk.fulfilled, (state) => {
        state.actionLoading = false;
        state.success = 'Асинхронный расчет запущен';
      })
      .addCase(deleteFoundationThunk.fulfilled, (state) => {
        state.actionLoading = false;
        state.current = null;
        state.cartFoundationId = null;
        state.cartItemsCount = 0;
        state.success = 'Черновик удален';
      })
      .addCase(updateFoundationSoilPutThunk.fulfilled, (state) => {
        state.actionLoading = false;
        state.success = 'm-m PUT: услуга обновлена';
      })
      .addCase(updateFoundationSoilPatchThunk.fulfilled, (state) => {
        state.actionLoading = false;
        state.success = 'm-m PATCH: услуга обновлена';
      })
      .addCase(updateFoundationSoilByIdPatchThunk.fulfilled, (state) => {
        state.actionLoading = false;
        state.success = 'm-m PATCH: глубина обновлена';
      })
      .addCase(removeFoundationSoilThunk.fulfilled, (state) => {
        state.actionLoading = false;
        state.success = 'm-m DELETE: услуга удалена';
      })
      .addCase(removeFoundationSoilByIdThunk.fulfilled, (state) => {
        state.actionLoading = false;
        state.success = 'Грунт удален из чернового фундамента';
      })
      .addCase(logoutSuccess, (state) => {
        state.cartFoundationId = null;
        state.cartItemsCount = 0;
        state.current = null;
        state.list = [];
        state.error = null;
        state.success = null;
      });

    actionRejected.forEach((matcher) => {
      builder.addCase(matcher, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload ?? 'Ошибка изменения заявки';
      });
    });
  },
});

export const { setFoundationFilters, clearFoundationMessages, clearCurrentFoundation } = foundationsSlice.actions;
export default foundationsSlice.reducer;
