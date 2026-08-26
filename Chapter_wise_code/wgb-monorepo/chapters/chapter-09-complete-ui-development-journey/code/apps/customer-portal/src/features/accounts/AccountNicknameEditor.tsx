import { useState } from 'react';
import { Button, TextField } from '@wgb/design-system/react';
import type { Account } from '@wgb/sample-data';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { renameAccountNickname } from './accounts.slice';

interface AccountNicknameEditorProps {
  account: Account;
  customerId: string;
  accessToken?: string;
}

/**
 * Chapter 9's capstone UI: the smallest real "edit something and see it
 * persist" flow the app has. It's deliberately not a modal or a separate
 * page - Chapter 9's design phase notes favor "editing in place, in
 * context" for low-risk, single-field changes, reserving dedicated screens
 * (like TransferPage) for anything that moves money.
 *
 * State machine is intentionally small: viewing -> editing -> (saving) ->
 * viewing again, with the account card itself never unmounting.
 */
export function AccountNicknameEditor({ account, customerId, accessToken }: AccountNicknameEditorProps) {
  const dispatch = useAppDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [draftNickname, setDraftNickname] = useState(account.nickname);
  const renamingAccountId = useAppSelector((state) => state.accounts.renamingAccountId);
  const isSaving = renamingAccountId === account.id;

  function startEditing() {
    setDraftNickname(account.nickname);
    setIsEditing(true);
  }

  function cancelEditing() {
    setIsEditing(false);
  }

  async function handleSave() {
    const trimmed = draftNickname.trim();
    if (!trimmed || trimmed === account.nickname) {
      setIsEditing(false);
      return;
    }
    await dispatch(
      renameAccountNickname({ customerId, accountId: account.id, nickname: trimmed, accessToken }),
    );
    setIsEditing(false);
  }

  if (!isEditing) {
    return (
      <button
        type="button"
        className="wgb-account-nickname-editor__trigger"
        onClick={startEditing}
        aria-label={`Rename ${account.nickname}`}
      >
        {account.nickname}
        <span aria-hidden="true" className="wgb-account-nickname-editor__pencil">
          ✎
        </span>
      </button>
    );
  }

  return (
    <form
      className="wgb-account-nickname-editor"
      onSubmit={(event) => {
        event.preventDefault();
        void handleSave();
      }}
    >
      <TextField
        label={`Nickname for ${account.type.replace('-', ' ')} account`}
        value={draftNickname}
        onChange={(event) => setDraftNickname(event.target.value)}
        maxLength={40}
        autoFocus
        disabled={isSaving}
      />
      <div className="wgb-account-nickname-editor__actions">
        <Button type="submit" size="sm" isLoading={isSaving}>
          Save
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={cancelEditing} disabled={isSaving}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
